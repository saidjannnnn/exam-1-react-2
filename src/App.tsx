import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/Layout'
import Zustan from './pages/Zustan'
import Redux from './pages/Redux'
import { Provider } from 'react-redux'
import { store } from './store/store'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Zustan />
        },
        {
          path: "/redux",
          element:<Provider store={store}>
              <Redux />
            </Provider>
        }
      ]
    }
  ])
  return <RouterProvider router={router} />
}

export default App