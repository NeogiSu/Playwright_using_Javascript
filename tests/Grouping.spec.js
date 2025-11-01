
import {test, expect} from '@playwright/test'

test.beforeAll(async()=>{
    console.log('Before All Test Hooks')
})

test.afterAll(async()=>{
    console.log('After All Test Hooks')
})

test.beforeEach(async()=>{
    console.log('Before Each Test Hooks')
})

test.afterEach(async()=>{
    console.log('After Each Test Hooks')
})

test.describe('Group 1',()=>{
    test('Test1',async({page})=>{
    console.log('Test 1.....')
})
test('Test3',async({page})=>{
    console.log('Test 3.....')
})

})

test.describe('Group 2',()=>{

    test('Test2',async({page})=>{
    console.log('Test 2.....')
})

test('Test4',async({page})=>{
    console.log('Test 4.....')
})

})



