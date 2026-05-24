//Online Course Platform
class Instructor {
  private name: string;
  private courses: Course[];

  constructor(name: string) {
    this.name = name;
    this.courses = [];
  }

  addCourse(course: Course) {
    this.courses.push(course);
    course.setInstructor(this);
  }

  getName(): string {
    return this.name;
  }

  getCourses(): Course[] {
    return this.courses;
  }
}

class Course {
  private title: string;
  private instructor?: Instructor;
  private students: Student[];

  constructor(title: string) {
    this.title = title;
    this.students = [];
  }

  setInstructor(instructor: Instructor) {
    this.instructor = instructor;
  }

  getInstructor(): Instructor | undefined {
    return this.instructor;
  }

  getTitle(): string {
    return this.title;
  }

  getStudents(): Student[] {
    return this.students;
  }
  enrollStudent(student: Student) {
    this.students.push(student);
    student.enrollCourse(this);
  }
}

class Student {
  private name: string;
  private enrolledCourse?: Course;

  constructor(name: string) {
    this.name = name;
  }

  enrollCourse(course: Course) {
    this.enrolledCourse = course;
  }

  getInsturctorName(): string | undefined {
    return this.enrolledCourse?.getInstructor()?.getName();
  }

  getName():string{
    return this.name;
  }
}

const alice = new Instructor("Alice");
const dsa = new Course("Data Structures");
const sysDesign = new Course("System Design");

alice.addCourse(dsa);
alice.addCourse(sysDesign);

const bob = new Student("Bob");
const charlie = new Student("Charlie");

dsa.enrollStudent(bob);
dsa.enrollStudent(charlie);
sysDesign.enrollStudent(charlie);

console.log(`${alice.getName()}'s courses:`);
for (const c of alice.getCourses()) console.log(`  - ${c.getTitle()}`);

console.log(`Students in ${dsa.getTitle()}:`);
for (const s of dsa.getStudents()) console.log(`  - ${s.getName()}`);

console.log(`${bob.getName()}'s instructor: ${bob.getInsturctorName()}`);
