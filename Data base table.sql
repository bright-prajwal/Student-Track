create database student_db;

use student_db;


create table students (
  id int auto_increment primary key,
  name Text(100),
  studentId varchar(50) unique,
  phone bigint,
  subjects text
);