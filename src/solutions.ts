const multiplyValue = (value: number, multiplier?: number) => {
  if (multiplier === undefined) {
    return value * 2;
  } else {
    return value * multiplier;
  }
};

const processInput = (value: string | number | boolean) => {
  if (typeof value === "string") {
    return `"${value.trim().toLowerCase()}"`;
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    if (value === true) {
      return `"Active"`;
    } else {
      return `"Inactive"`;
    }
  }
};

const formatCoordinate = (
  coordinate: readonly [
    latitude: number,
    longitude: number,
    locationName: string,
  ],
) => {
  const [latitude, longitude, locationName] = coordinate;
  return `"Location: ${locationName} (${latitude}, ${longitude})"`;
};

const concatenateArrays = <T>(...arrays: T[][]): T[] => {
  return arrays.flat();
};

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}
const getPopularCourses = (
  coursess: Course[],
  minStudents: number,
): Course[] => {
  return coursess.filter(
    (sub) => sub.isPublished && sub.students >= minStudents,
  );
};

const pluckValues = <T, K extends keyof T>(items: T[], key: K): T[K][] => {
  return items.map((item) => item[key]);
};

class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }
  getDetails(): number | string {
    return `"Employee: ${this.name}, Base Salary: ${this.baseSalary}"`;
  }
}
class Manager extends Employee {
  private department: string;
  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }
  getRoleInfo(): string {
    return `"Manager of ${this.department}: ${this.name}"`;
  }
}

const manager = new Manager("Alice", 50000, "Engineering");

const validateAgeAsync = (age: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }
  });
};
