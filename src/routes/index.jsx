import DefaultLayout from "../layouts/DefaultLayout";
import DefaultRoutes from "./DefaultRoutes";
import {Routes, Route} from "react-router-dom";


const Router = () => {
    return (
        <Routes>
            <Route path="/" element={<DefaultLayout />}>
              {Object.values(DefaultRoutes).map((route, index) => (
                <Route key={index} path={route.link} element={route.element} />
              ))}
            </Route>
        </Routes>
    )
}

export default Router;