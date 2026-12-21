import{test,expect} from '@playwright/test';
import { request } from 'https';

test('Validate GET API response',async({request})=>{

    const response = await request.get('https://jsonplaceholder.typicode.com/users/5')

    //Verify the status code is 200

    expect(response.status()).toBe(200);

    //Verify the status msg is ok 
    expect(response.statusText()).toBe('OK');

    //Verify successful msg
    expect(response.ok()).toBeTruthy();

    //Validate response body
    const responseBody = await response.json();
    expect(responseBody.name).toBe('Chelsey Dietrich');
    expect(responseBody.address.city).toBe('Roscoeview');

    console.log(responseBody);
    //Other validations
    expect(responseBody.id).toBe(5);
    expect(responseBody.email).toContain('@');
    expect(responseBody).toHaveProperty('address.geo');
    expect(responseBody).toMatchObject({
        "company": {
        "name": "Keebler LLC",
        "catchPhrase": "User-centric fault-tolerant solution",
        "bs": "revolutionize end-to-end systems"
    }})

   // console.log(await response.body())

})