import { Link, useLocation } from "react-router-dom"
import { routes } from "../routes/routesConfig"

export default function Sidebar(){

  const location = useLocation()

  return(

    <div className="w-64 h-screen bg-white shadow-md p-6">

      <h1 className="text-2xl font-bold mb-8">
        HRMS
      </h1>

      <nav className="flex flex-col gap-3">

        {routes.filter(r => r.showInSidebar).map((route)=>{

          const active = location.pathname === route.path

          return(

            <Link
              key={route.path}
              to={route.path}
              className={`px-4 py-2 rounded-lg transition
                ${active
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-200"
                }
              `}
            >
              {route.name}
            </Link>

          )

        })}

      </nav>

    </div>

  )
}
