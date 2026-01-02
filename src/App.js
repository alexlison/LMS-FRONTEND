import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import SignUp from './Components/SignUp';
import Sidebar from './Components/Sidebar';
import Navbar from './Components/Navbar';
import ViewStudents from './Components/ViewStudents';
import Login from './Components/Login';
import AdminHome from './Components/AdminHome';
import HomeNavbar from './Components/HomeNavbar';
import Home from './Components/Home';
import ViewBooks from './Components/viewBooks';
import AddBook from './Components/AddBook';
import AssignBooks from './Components/AssignBooks';
import BookAssign from './Components/BookAssign';
import ViewAllBooks from './Components/ViewAllBooks';
import MyBooks from './Components/MyBooks';
import AddTeacher from './Components/AddTeacher';
import TeacherNavbar from './Components/TeacherNavbar';
import TeacherSidebar from './Components/TeacherSidebar';
import TeacherDashboard from './Components/TeacherDashboard';
import BorrowBook from './Components/BorrowBook';

function App() {
  return (
    <BrowserRouter>
    <Routes>
     <Route path='/' element={<Login />} /> 
     <Route path='/adminHome' element={<AdminHome />} /> 
     <Route path='/addStudent' element={<SignUp />} />   
     <Route path='/addBook' element={<AddBook />} />   
     <Route path='/sidebar' element={<Sidebar />} />  
     <Route path='/navbar' element={<Navbar />} />  
     <Route path='/home' element={<Home />} />  
     <Route path='/homeNavbar' element={<HomeNavbar />} />  
     <Route path='/viewStudents' element={<ViewStudents />} />  
     <Route path='/viewBooks' element={<ViewBooks />} />  
     <Route path='/assignBooks' element={<AssignBooks />} />  
     <Route path='/bookAssign/:bookId' element={<BookAssign />} />  
     <Route path='/books' element={<ViewAllBooks />} />  
     <Route path='/myBooks' element={<MyBooks />} />  
     <Route path='/addTeacher' element={<AddTeacher />} />  
     <Route path='/teacherNavbar' element={<TeacherNavbar />} />  
     <Route path='/teacherSidebar' element={<TeacherSidebar />} />  
     <Route path='/teacherHome' element={<TeacherDashboard />} />  
     <Route path='/borrowBooks' element={<BorrowBook />} />  
     
    </Routes>
      
      
    </BrowserRouter>
  );
}

export default App;
