import Sidebar from "../components/Sidebar"

export default function DashboardLayout({ children }:any){

  return(

    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-6">
        {children}
      </main>

    </div>

  )
}
