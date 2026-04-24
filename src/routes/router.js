import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Join from '../pages/member/Join';
import Layout from '../pages/layout/Layout';
import Main from '../pages/main/Main';
import Login from '../pages/member/Login';
import AuthLayout from '../pages/layout/AuthLayout';
import MyPage from '../pages/member/MyPage';

const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{
				path: "",
				element: <Main />
			},
			{
				path: "member/join",
				element: <Join />
			},
			{
				path: "member/login",
				element: <Login />
			},
			{
				element: <AuthLayout />,
				children: [
					{
						path: "member/my-page",
						element: <MyPage />
					}
				]
			}
		]
	},
])

export default router;