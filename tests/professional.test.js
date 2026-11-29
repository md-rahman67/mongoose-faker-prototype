const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

// Four professional generators.
const professionalSchema = new mongoose.Schema({
    jobTitle: String,
    department: String,
    companyName: String,
    salary: Number
});

const Employee = mongoose.model("SemanticEmployee", professionalSchema);

test("generate 100 employees and check professional generators", async () => {
    const employees = await generateData(Employee, 100);
    assert.strictEqual(employees.length, 100);

    // These are the choices in the department generator.
    const departments = [
        "Engineering", "Sales", "Marketing", "Human Resources",
        "Finance", "Operations", "Customer Support", "IT"
    ];

    employees.forEach(employee => {
        for (const field of ["jobTitle", "department", "companyName"]) {
            assert.strictEqual(typeof employee[field], "string");
            assert.ok(employee[field].trim().length > 0, field + " should not be empty");
        }
        assert.ok(departments.includes(employee.department));
        assert.strictEqual(typeof employee.salary, "number");
        assert.ok(Number.isFinite(employee.salary));
        assert.ok(employee.salary >= 30000 && employee.salary <= 100000);
    });
});
