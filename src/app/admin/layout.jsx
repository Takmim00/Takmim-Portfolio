import "react-toastify/dist/ReactToastify.css";
import AdminLayout from "../../component/admin/AdminLayout";

export const metadata = {
  title: "Admin Dashboard | Takmim Portfolio",
  description: "Manage portfolio content, projects, and personal data.",
};

export default function Layout({ children }) {
  return <AdminLayout>{children}</AdminLayout>;
}
