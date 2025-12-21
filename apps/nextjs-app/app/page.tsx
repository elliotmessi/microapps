export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Next.js 应用</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-blue-100 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">欢迎使用 Next.js</h2>
          <p className="text-gray-700">这是一个使用 App Router 和 Tailwind CSS 的 Next.js 应用。</p>
        </div>
        <div className="p-4 bg-green-100 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">已集成 microApp</h2>
          <p className="text-gray-700">该应用已配置为微前端子应用，可以通过 microApp 框架被主应用加载。</p>
        </div>
      </div>
    </div>
  );
}
