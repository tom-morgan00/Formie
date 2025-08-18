import { CreateUserForm } from "@/features/users/components";

export default function CreateUserPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">User Management</h1>
        <CreateUserForm />
      </div>
    </div>
  );
}
