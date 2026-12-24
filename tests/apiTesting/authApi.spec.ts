import {test,expect} from '@playwright/test'

test('verify Bearer Token Authentication',async({request})=>{

    //1.Step - Create the Bearer Token using the Post method

    const tokenResponse = await request.post('https://dummyjson.com/auth/login',
    {data: 
{
"username": "emilys",
"password": "emilyspass",
"expiresInMins": 30
}
    }
    );

    //Validate the TokenResponse
    expect(tokenResponse.status()).toBe(200);

//Step2 - Extract access token from Response

const tokenRespBody = await tokenResponse.json()

const accessToken = await tokenRespBody.accessToken

console.log("Generated Token",accessToken);

expect(accessToken).toBeTruthy();

// STep 3 : Send GET Request with the Bearer Token generated in Previous step

const  getResponse = await request.get('https://dummyjson.com/auth/me',{
    headers:{
       Authorization : `Bearer ${accessToken}`
    }
})

const userRes = await getResponse.json();

console.log("First Name of User : ", userRes.firstName);

console.log('Authenticated User :',userRes);

//4. Validate authenticated Response

expect(getResponse.status()).toBe(200);

expect(userRes.username).toBe('emilys');

expect(userRes.firstName).toBe('Emily');

expect(userRes.address.state).toBe('Mississippi');

expect(userRes).toHaveProperty('address.country');


})