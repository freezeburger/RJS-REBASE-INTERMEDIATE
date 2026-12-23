import { createBrowserRouter } from "react-router";
import * as Pages from "@/pages";
import * as Layouts from "@/layouts";


export const router = createBrowserRouter([
    {
        Component: Layouts.AppLayout,
        children: [
            {
                path: "/",
                Component: Pages.Home,
                handle: {
                    title: "Home"
                }
            },
            {
                path: "/balance",
                Component: Pages.Balance,
                handle: {
                    title: "Balance"
                }
            },
            {
                path: "/selection",
                Component:() => <Pages.Selection preload={true} />,// Pages.Selection,
                handle: {
                    title: "Selection"
                }
            },
            {
                path: "/product/:id",
                Component:Pages.Detail,
                loader: async ({ params }) => {
                    const id = params.id;
                    const response = await fetch(`https://dummyjson.com/products/${id}`);
                    const product = await response.json();
                    return product;
                },
                handle: {
                    title: "Detail"
                }
            },
            {
                path: "/list",
                Component: Pages.List,
                handle: {
                    title: "List"
                }
            },
            {
                path: "/notification",
                Component: Pages.Notification,
                handle: {
                    title: "Notification"
                }
            }
        ]
    },

]);
