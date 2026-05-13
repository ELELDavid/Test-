const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 text-white mb-4">
              <span className="text-2xl">🌍</span>
              <span className="text-lg font-bold">语言学习平台</span>
            </div>
            <p className="text-sm">
              沉浸式多语种学习体验，助您轻松掌握英语、日语、韩语等主流语言。
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">首页</a></li>
              <li><a href="/courses" className="hover:text-white transition-colors">课程中心</a></li>
              <li><a href="/progress" className="hover:text-white transition-colors">学习进度</a></li>
              <li><a href="/community" className="hover:text-white transition-colors">社区交流</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">学习资源</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">学习指南</a></li>
              <li><a href="#" className="hover:text-white transition-colors">常见问题</a></li>
              <li><a href="#" className="hover:text-white transition-colors">学习技巧</a></li>
              <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">关注我们</h3>
            <div className="flex space-x-4">
              <span className="text-2xl cursor-pointer hover:text-white transition-colors">📱</span>
              <span className="text-2xl cursor-pointer hover:text-white transition-colors">💬</span>
              <span className="text-2xl cursor-pointer hover:text-white transition-colors">📧</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
          <p>© 2024 语言学习平台. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
