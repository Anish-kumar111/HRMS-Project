import { BrowserRouter, Routes, Route } from "react-router-dom"
import DashboardLayout from "./layout/DashboardLayout"
import { routes } from "./routes/routesConfig"

export default function App(){

  return(

    <BrowserRouter>

      <DashboardLayout>

        <Routes>

          {routes.map((route)=>(

            <Route
              key={route.path}
              path={route.path}
              element={<route.component />}
            />

          ))}

        </Routes>

      </DashboardLayout>

    </BrowserRouter>

  )
}
