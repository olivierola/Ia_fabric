import Card from "../components/Card";
import { Cpu, Database, Users, MessageSquare } from "lucide-react";

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total IAs" value="4" icon={Cpu} />
        <Card title="Data Sources" value="12" icon={Database} />
        <Card title="Authorized Users" value="8" icon={Users} />
        <Card title="Active Chatbots" value="3" icon={MessageSquare} />
      </div>
      <div className="mt-8 bg-slate-800 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Global Usage Statistics</h2>
        <p className="text-slate-400">
          (Charts for global requests, resource usage, etc. will be displayed here)
        </p>
        {/* Placeholder for a chart component */}
        <div className="h-64 bg-slate-700 rounded-md mt-4 flex items-center justify-center">
          Chart Area
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
