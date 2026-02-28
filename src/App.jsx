import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import DefaultPage from './view/DefaultPage'
import PageOne from './view/PageOne'
import PageTwo from './view/PageTwo'
import './App.css'


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children:[
      {
        index: true,
        element: <DefaultPage/>
      },
      {
        path: "/pageOne",
        element: <PageOne/>
      },
      {
        path: "/pageTwo",
        element: <PageTwo/>
      }
    ]
  },
],
{
  basename: "/teachersuggestion/"
}
)


export default function App() {
  return (
    <RouterProvider router={router}/>
  )
}
