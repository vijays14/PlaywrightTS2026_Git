import{test,expect} from '@playwright/test';

test('API Validation Methods',async({request})=>{

//1. Sent Get request
const response = await request.get('https://jsonplaceholder.typicode.com/users/10')

//2. Validate status 

expect(response.status()).toBe(200);
expect(response.ok).toBeTruthy();

//3.Get Response Body

const resBody = await response.json();

//4. Validate user details
expect(resBody.id).toBe(10);
expect(resBody.name).toBe('Clementina DuBuque');
expect(resBody.username).toBe('Moriah.Stanton');

//5.Validate Email
expect(resBody.email).toContain('@');

//6.Validate Address
expect(resBody.address).toHaveProperty('zipcode');
expect(resBody.address.zipcode).toBe('31428-2261');

//7.Validate Company
expect(resBody.company).toHaveProperty('bs');
expect(resBody.company.bs).toBe('target end-to-end models');

//8.To validate the String length of username
expect(resBody.username).toHaveLength(14);

//9. To use the methods GreaterThan or lessThan or GreaterthanorEqualto or LessthanorEqualto
expect(resBody.id).toBeGreaterThan(5);
expect(resBody.id).toBeLessThan(15);
expect(resBody.id).toBeGreaterThanOrEqual(10);
expect(resBody.id).toBeLessThanOrEqual(11);

//10.to Validate toBeNull or toBeUndefined - as this response body didnt have any null or undefined values, checking its opposite values
expect(resBody.website).not.toBeUndefined();
expect(resBody.phone).not.toBeNull();

//11.to validate toEqual method
expect(resBody.company).toEqual(
    {
        "name": "Hoeger LLC",
        "catchPhrase": "Centralized empowering task-force",
        "bs": "target end-to-end models"
    }
)

//12. To Validate toMatch - method- which uses the regex 
expect(resBody.phone).toMatch(/^\d{3}-\d{3}-\d{4}$/)

console.log('All API validation methods Passed');


})