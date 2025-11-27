import { Fragment } from "react";

function NewsPage() {
  return (
    <Fragment>
      <div className="max-w-xl mx-auto py-10 px-4 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Welcome to the News Page</h1>
        <ul className="space-y-4">
          <li>
            <a href="/news/1" className="block p-4 bg-gray-100 rounded hover:bg-blue-100 transition-colors text-lg font-medium text-blue-700">News Item 1</a>
          </li>
          <li>
            <a href="/news/2" className="block p-4 bg-gray-100 rounded hover:bg-blue-100 transition-colors text-lg font-medium text-blue-700">News Item 2</a>
          </li>
          <li>
            <a href="/news/3" className="block p-4 bg-gray-100 rounded hover:bg-blue-100 transition-colors text-lg font-medium text-blue-700">News Item 3</a>
          </li>
        </ul>
      </div>
    </Fragment>
  );
}

export default NewsPage;
