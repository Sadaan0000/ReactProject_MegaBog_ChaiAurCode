export default function App() {
console.log(import.meta.env.VITE_APPWRITE_URL);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black dark:bg-black dark:text-white">
      <h1 className="text-4xl font-bold">Dark Mode Test</h1>
    </div>
  )
}