async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6">
        Users List
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-5 rounded-lg shadow"
          >
            <h3 className="font-semibold text-lg mb-2 text-blue-600 hover:text-blue-800 transition">
  {user.name}
</h3>


            <p className="text-gray-700">
              Email: {user.email}
            </p>

            <p className="text-gray-700">
              Company: {user.company.name}
            </p>

            <p className="text-gray-700">
              City: {user.address.city}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
