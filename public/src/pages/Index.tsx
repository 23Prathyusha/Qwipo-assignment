import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { CustomerList } from "@/components/CustomerList";
import { CustomerDetail } from "@/components/CustomerDetail";
import { CustomerForm } from "@/components/CustomerForm";

const Index = () => {
  return (
    <div className="dashboard-container">
      <Layout>
        <Routes>
          <Route path="/" element={<CustomerList />} />
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/customers/new" element={<CustomerForm />} />
          <Route path="/customers/:id" element={<CustomerDetail />} />
          <Route path="/customers/:id/edit" element={<CustomerForm />} />
        </Routes>
      </Layout>
    </div>
  );
};

export default Index;
