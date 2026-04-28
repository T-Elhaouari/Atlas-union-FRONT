// pages/admin/AdminDashboard.jsx
const AdminDashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-4xl text-primary">
          admin_panel_settings
        </span>
      </div>
      <h1 className="text-2xl font-headline font-bold text-on-surface mb-2">
        Admin Dashboard
      </h1>
      <p className="text-on-surface-variant">
        Select a section from the sidebar to get started
      </p>
    </div>
  )
}

export default AdminDashboard