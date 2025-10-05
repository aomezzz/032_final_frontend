import { createBrowserRouter } from "react-router";
import AddBooks from "../pages/AddBooks";
import AddJournal from "../pages/AddJournal";
import AddComic from "../pages/AddComic ";
import EditItem from "../pages/UpdateItem";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import Books from "../pages/Books";
import Journals from "../pages/Journals";
import Comics from "../pages/Comics";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/add-book",
    element: <AddBooks />,
  },
  {
    path: "/add-journal",
    element: <AddJournal />,
  },
   {
    path: "/add-comic",
    element: <AddComic />,
  },
  {
    path: "/update/:type/:id",
    element: <EditItem />,
  },

  {
    path: "/books",
    element: <Books />,
  },
  {
    path: "/journals",
    element: <Journals />,
  },
  {
    path: "/comics",
    element: <Comics />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
export default router;
