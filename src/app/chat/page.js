async function getChats() {
  const res = await fetch("https://dummyjson.com/comments");
  const data = await res.json();
  return data.comments;
}

export default async function ChatPage() {
  const chats = await getChats();

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6">
        Chat Conversations
      </h2>

      <div className="max-w-2xl mx-auto space-y-4">
        {chats.slice(0, 8).map((chat) => (
          <div
            key={chat.id}
            className="bg-blue-100 p-4 rounded-lg shadow"
          >
            <p className="font-semibold text-blue-800 mb-1">
              {chat.user.username}
            </p>

            <p className="text-gray-800">
              {chat.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
