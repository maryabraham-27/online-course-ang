import { Component } from '@angular/core';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {
  course=[
    {
      id:1,
      title:'C',
      description:'C programming is a fast, general-purpose language used to build efficient software and interact closely with computer hardware.',
      image:'https://tse4.mm.bing.net/th/id/OIP.OScPWrdbv_3JTsONabuhTQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:2,
      title:'C++',
      description:'C++ is a powerful, general-purpose programming language that supports both procedural and object-oriented programming for building fast and efficient software.',
      image:'https://tse2.mm.bing.net/th/id/OIP.c9BbPNmGFrhbXYTdOTG6FAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:3,
      title:'PHP',
      description:'PHP is a server-side scripting language used to create dynamic and interactive websites.',
      image:'https://th.bing.com/th/id/OIP.yfCUerPBLjrk1FY8prqzaQHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:4,
      title:'C#',
      description:'C# is a modern, object-oriented programming language developed by Microsoft for building Windows applications, web services, and games using the .NET framework.',
      image:'https://tse2.mm.bing.net/th/id/OIP.EanhlkNDSoYVVm3g-zdVBwHaFq?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:5,
      title:'DBMS',
      description:'DBMS (Database Management System) is software that allows users to create, manage, and manipulate databases efficiently and securely.',
      image:'https://tse4.mm.bing.net/th/id/OIP.-ICMvbb4A-qU_5chT1CILQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:6,
      title:'RDBMS',
      description:'RDBMS (Relational Database Management System) is a type of DBMS that stores data in structured tables with rows and columns and allows relationships between tables using keys.',
      image:'https://tse2.mm.bing.net/th/id/OIP.VecWfpdSRxns6Plmf-51mAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:7,
      title:'Java',
      description:'Java is a high-level, object-oriented programming language that is platform-independent and widely used for building web, mobile, and desktop applications.',
      image:'https://tse2.mm.bing.net/th/id/OIP.ufKFAQ3ZTmBuqQRaGK871AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:8,
      title:'Python',
      description:'Python is a high-level, interpreted programming language known for its simplicity, readability, and versatility in web development, data science, automation, and more.',
      image:'https://tse4.mm.bing.net/th/id/OIP.mcDM32dcz8M_EliALCY1JAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id:9,
      title:'Web Technology',
      description:'Web Technology refers to the tools, languages, and protocols used to create and manage websites and web applications that run on the internet.',
      image:'https://st.depositphotos.com/1152339/2953/i/950/depositphotos_29534599-stock-photo-seo-web-development-concept-web.jpg'
    }
  ]
}
