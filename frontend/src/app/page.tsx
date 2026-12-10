"use client";
import { ROUTES } from "@/shared/config/routes";
import NavBar from "@/shared/components/nav-bar/NavBar";
import { ILinkInfo } from "@/shared/components/nav-bar/NavBar.props";
import Todo from "@/shared/components/todo/todo";

export default function Home() {

    const links: ILinkInfo[] = [
      {
      name: 'Locations',
      path: ROUTES.locations
    },
    {
      name: 'Positions',
      path: ROUTES.positions
    },
          {
      name: 'Departments',
      path: ROUTES.departments
    },

  ] 

  return (
  <>
    {/* <Todo/> */}
      {/* <h1>Home</h1>
      <NavBar links={links}/> */}
    </>
  );
}