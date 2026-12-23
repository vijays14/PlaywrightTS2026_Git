import {test,expect} from '@playwright/test'

test('verify Bearer Token Authentication',async({request})=>{

    //1.Step - Create the Bearer Token using the Post method

    const tokenResponse = await request.post('https://dummyjson.com/auth/login',
        {data: 
            {
            username:'emilys',
            password:'emilypass',
            expiresInMins:30
            }

        }
    );

    //Validate the TokenResponse
    expect(tokenResponse.status()).toBe(200);

//Step2 - Extract access token from Response

const tokenRespBody = await tokenResponse.json()

const accessToken = await tokenRespBody.accessToken

console.log(accessToken);
})