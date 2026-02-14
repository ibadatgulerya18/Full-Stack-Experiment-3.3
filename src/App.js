import { useState } from "react";

/* ========= CLASS HIERARCHY ========= */

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "Person";
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}`;
  }
}

// Student subclass
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  // Method overriding
  getRole() {
    return "Student";
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}, Course: ${this.course}`;
  }
}

// Teacher subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "Teacher";
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}, Subject: ${this.subject}`;
  }
}

/* ========= REACT UI ========= */

export default function App() {
  // Demonstrating polymorphism
  const [people] = useState([
    new Person("Rahul", 40),
    new Student("Ibadat", 19, "AI & ML"),
    new Teacher("Sharma Sir", 50, "Mathematics"),
  ]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center mb-6">
          Person Class Hierarchy
        </h1>

        {/* Rendering instances */}
        <div className="space-y-4">
          {people.map((p, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 bg-gray-50 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-blue-600">
                {p.getRole()}
              </h2>

              {/* Polymorphism in action */}
              <p className="text-gray-700">
                {p.getDetails()}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
