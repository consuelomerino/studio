// Note: This page intentionally doesn't use the main layout to provide a clean slate for testing.

export default function DemoPage() {
  return (
    <>
      <style>{`
        body { background-color: white !important; }
      `}</style>
      <div className="bg-white text-black min-h-screen p-4 sm:p-8 font-sans">
        <div className="max-w-4xl mx-auto">
          <header className="border-b border-gray-200 pb-4 mb-8">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-800">Selenium Ace - Demo Site</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              A simple page to practice your automation skills.
            </p>
          </header>

          <main className="grid md:grid-cols-2 gap-8">
            <section id="login-section">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800">Login Form</h2>
              <div className="space-y-4 p-6 border border-gray-200 rounded-lg bg-gray-50">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-black"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-black"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  id="login-button"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Sign in
                </button>
                <p id="login-message" className="text-sm text-center h-5"></p>
              </div>
            </section>

            <section id="content-section">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800">Page Content</h2>
              <div className="space-y-4 p-6 border border-gray-200 rounded-lg bg-gray-50 h-full">
                <h3 id="welcome-header" className="text-lg font-bold text-gray-800">
                  Welcome, Guest!
                </h3>
                <p className="text-sm text-gray-600">Use the login form to access protected content.</p>
                <div
                  id="protected-content"
                  className="hidden p-4 bg-green-100 border border-green-300 rounded-md"
                >
                  <p className="font-semibold text-green-800">
                    Congratulations! You have successfully logged in.
                  </p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            document.addEventListener('DOMContentLoaded', () => {
              const loginButton = document.getElementById('login-button');
              if(loginButton) {
                loginButton.addEventListener('click', () => {
                  const emailEl = document.getElementById('email');
                  const passwordEl = document.getElementById('password');
                  const message = document.getElementById('login-message');
                  const welcomeHeader = document.getElementById('welcome-header');
                  const protectedContent = document.getElementById('protected-content');
                  
                  if(!emailEl || !passwordEl || !message || !welcomeHeader || !protectedContent) return;

                  const email = emailEl.value;
                  const password = passwordEl.value;

                  if (email === 'test@example.com' && password === 'password123') {
                    message.textContent = 'Login successful!';
                    message.style.color = 'green';
                    welcomeHeader.textContent = 'Welcome, test@example.com!';
                    protectedContent.style.display = 'block';
                  } else {
                    message.textContent = 'Invalid email or password.';
                    message.style.color = 'red';
                    welcomeHeader.textContent = 'Welcome, Guest!';
                    protectedContent.style.display = 'none';
                  }
                });
              }
            });
          `,
        }}
      />
    </>
  );
}
