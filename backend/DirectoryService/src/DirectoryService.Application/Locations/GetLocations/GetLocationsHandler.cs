using System.Data;
using System.Text.Json;
using System.Text.Json.Serialization;
using CSharpFunctionalExtensions;
using Dapper;
using DirectoryService.Contracts.Common;
using DirectoryService.Contracts.Locations.GetLocations;
using DirectoryService.Domain.ValueObjects;
using FluentValidation;
using Shared.Core.Abstractions;
using Shared.Core.Database;
using Shared.Core.Validation;
using Shared.Kernel.Failures;

namespace DirectoryService.Application.Locations.GetLocations;

public class GetLocationsHandler: IQueryHandler<PagedResult<GetLocationsResponseItem>, GetLocationsQuery>
{
    private readonly IDbConnectionFactory _connectionFactory;
    private readonly IValidator<GetLocationsRequest> _validator;

    public GetLocationsHandler(
        IDbConnectionFactory connectionFactory,
        IValidator<GetLocationsRequest> validator)
    {
        _connectionFactory = connectionFactory;
        _validator = validator;
    }
    
    public async Task<Result<PagedResult<GetLocationsResponseItem>, FailList>> Handle(
        GetLocationsQuery query,
        CancellationToken cancellationToken)
    {
        var validate = await _validator.ValidateAsync(query.Request, cancellationToken);
        if (!validate.IsValid)
            return validate.ToFailList();

        using var connection = await _connectionFactory.CreateConnectionAsync(cancellationToken);
        long? totalCount = null;

        var orders = new Dictionary<string, string?>
        {
            ["name"] = "l.name", ["createdAt"] = "l.created_at", ["departmentCount"] = " department_count"
        };
        
        var parameters = new DynamicParameters();
        parameters.Add("dep_count", query.Request.DepartmentCount, DbType.Int32);
        parameters.Add("offset", (query.Request.PageSettings.Page - 1) * query.Request.PageSettings.PageSize, DbType.Int32);
        parameters.Add("page_size", query.Request.PageSettings.PageSize, DbType.Int32);
        
        string where = "coalesce(dl.department_count, 0) >= @dep_count";
        if (!string.IsNullOrWhiteSpace(query.Request.Search))
        {
            where += " and l.name ilike '%' || @search || '%'";
            parameters.Add("search", query.Request.Search, DbType.String);
        }
        
        var sql = $"""
                   with dep_loc as ( 
                     select location_id, count(*) as department_count
                     from department_location
                     group by location_id
                   )
                   select l.id, l.name, l.created_at, coalesce(dl.department_count, 0) as department_count, l.address, count(*) over() as total_count from locations as l
                   left join dep_loc as dl on l.id = dl.location_id
                   where {where}
                   order by {orders[query.Request.SortBy]} {query.Request.SortDir}
                   limit @page_size offset @offset
                   """;
        
        var items = await connection.QueryAsync<GetLocationsResponseItem, long, string, long, GetLocationsResponseItem>(
            sql, 
            splitOn: "department_count, address, total_count", 
            map:
            (item, departmentCount, address, totalC) =>
            {
                if (totalCount is null)
                {
                    totalCount = totalC;
                }

                item.Address = AddressNormalize(address);
                item.DepartmentCount = departmentCount;
                return item;
            },
            param: parameters);
        
        return new PagedResult<GetLocationsResponseItem>(items, totalCount, query.Request.PageSettings.Page,
            query.Request.PageSettings.PageSize);
    }

    private string AddressNormalize(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
            return json;
        
        var raw = JsonSerializer.Deserialize<AddressJsonRaw>(json);
        if (raw is null)
            return string.Empty;
        
        return Address.Convert(raw.Country, raw.City, raw.Street, raw.HouseNumber, raw.PostalCode);
    }
}

public class AddressJsonRaw
{
    [JsonPropertyName("city")]
    public string City { get; set; } = null!;

    [JsonPropertyName("street")]
    public string Street { get; set; } = null!;

    [JsonPropertyName("country")]
    public string Country { get; set; } = null!;

    [JsonPropertyName("postal_code")]
    public string PostalCode { get; set; } = null!;

    [JsonPropertyName("house_number")]
    public string HouseNumber { get; set; } = null!;
}