import{test,expect} from '@playwright/test';

test('Student Assignment For TestingAPI',async({request})=>{

    //use - https://jsonplaceholder.typicode.com

    //1.Send a GET request to /users/1 and validate the user ID.

    const getResponse = await request.get('https://jsonplaceholder.typicode.com/users/1');

    const getResBody = await getResponse.json();

    expect(getResBody.id).toBe(1)

    //2.Send a GET request to /posts?userId=1 and validate the response is an array.

    const userResponse = await request.get('https://jsonplaceholder.typicode.com/posts?userId=1')

    //validate the response is an Array
    const userResBody = await userResponse.json();

    expect(Array.isArray(userResBody)).toBe(true);
    expect(userResBody.length).toBeGreaterThan(0);

    //3.Send a POST request to /posts with title, body and userId.

    const postResponse = await request.post('https://jsonplaceholder.typicode.com/posts',{
        data:{
            "userId": 20,
        "title": "djsgkjsgjghdskgfacere repellat provident occaecati excepturi optio reprehenderit",
        "body": "quia jfhs jsgsjgs jssj et suscipit"
        }
    })
    const postReqBody = await postResponse.json();

    //4.Validate the POST response status and generated ID.
    expect(postResponse.status()).toBe(201);
    //print the generated id - Generally the id is 101
    console.log(postReqBody.id);
    expect(postReqBody.id).toBe(101);

    //5.Validate the response content type.
    const responseHeaders = postResponse.headers();
    expect(responseHeaders['content-type']).toContain('application/json');
    
    //6.Validate specific JSON properties using expect().
    expect(postReqBody).toHaveProperty('body');

})