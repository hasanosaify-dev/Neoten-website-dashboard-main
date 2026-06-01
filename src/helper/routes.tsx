import { RouteObject } from "react-router-dom";

import {
  AddUsers,
  Home,
  Profile,
  UpdateUsers,
  Users,
  Settings,
  FAQs,
  Reviews,
  AddReviews,
  UpdateReviews,
  Team,
  AddTeam,
  UpdateTeam,
  Services,
  AddServices,
  UpdateServices,
  Messages,
  GalleryItems,
  GalleryTypes,
  Slides,
  AddSlides,
  UpdateSlides,
  Vacancies,
  AddVacancies,
  UpdateVacancies,
  JobApplications,
} from "@/screens";
import Login from "@/screens/account/Login";
import ForgotPassword from "@/screens/account/ForgotPassword";

type Route = RouteObject & {
  permission?: string;
};

const mainRoutes: Route[] = [
  {
    path: "/",
    permission: "dashboard",
    element: <Home />,
  },
  {
    path: "/users",
    permission: "users",
    children: [
      {
        index: true,
        element: <Users />,
      },
      {
        path: "add",
        element: <AddUsers />,
      },
      {
        path: ":id",
        element: <UpdateUsers />,
      },
    ],
  },
  {
    path: "/reviews",
    permission: "reviews",
    children: [
      {
        index: true,
        element: <Reviews />,
      },
      {
        path: "add",
        element: <AddReviews />,
      },
      {
        path: ":id",
        element: <UpdateReviews />,
      },
    ],
  },
  {
    path: "/team",
    permission: "team",
    children: [
      {
        index: true,
        element: <Team />,
      },
      {
        path: "add",
        element: <AddTeam />,
      },
      {
        path: ":id",
        element: <UpdateTeam />,
      },
    ],
  },
  {
    path: "/services",
    permission: "services",
    children: [
      {
        index: true,
        element: <Services />,
      },
      {
        path: "add",
        element: <AddServices />,
      },
      {
        path: ":id",
        element: <UpdateServices />,
      },
    ],
  },
  {
    path: "/vacancies",
    permission: "vacancies",
    children: [
      {
        index: true,
        element: <Vacancies />,
      },
      {
        path: "add",
        element: <AddVacancies />,
      },
      {
        path: ":id",
        element: <UpdateVacancies />,
      },
    ],
  },
  {
    path: "/gallery-items",
    permission: "gallery-items",
    element: <GalleryItems />,
  },
  {
    path: "/slides",
    permission: "slides",
    children: [
      {
        index: true,
        element: <Slides />,
      },
      {
        path: "add",
        element: <AddSlides />,
      },
      {
        path: ":id",
        element: <UpdateSlides />,
      },
    ],
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
  {
    path: "/faqs",
    element: <FAQs />,
  },
  {
    path: "/messages",
    element: <Messages />,
  },
  {
    path: "/gallery-types",
    element: <GalleryTypes />,
  },
  {
    path: "/job-applications",
    element: <JobApplications />,
  },
];

const authenticationRoutes: Route[] = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
];

const permissions = mainRoutes.map((route) => route.permission).filter(Boolean);

export { mainRoutes, authenticationRoutes, permissions };
