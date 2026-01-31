import {test, expect} from '@playwright/test'
import { request } from 'http';

test ('API get request', async ({request})=> {
const response = await request.get ('https://api.zippopotam.us/us/33162')
expect (response.status()).toBe(200)
const text = await response.text()
console.log (await response.json())
});


test.only ('API post', async ({request}) =>
{
    
})