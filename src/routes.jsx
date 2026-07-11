import { createBrowserRouter } from "react-router";
import MainLayout from "./Layouts/MainLayout";
import Home from "./Pages/Home/Home";
import Category from "./Pages/Category/Category";
import PagesLayout from "./Layouts/PagesLayout";
import Basket from "./Pages/Basket/Basket";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element:<Home />
            },
        ]
    },
    {
        path: "page",
        element: <PagesLayout />,
         children: [
            {
                path: "category/:slug" ,
                element:<Category />
            },
            {
                path: "basket",
                element: <Basket />
            }
        ]
    }
],
{
    basename: "/drinkland/"
}

)

export default router