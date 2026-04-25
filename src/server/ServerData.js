'use server'

import { addData } from "@/database/myData"
import { revalidatePath } from "next/cache"

export async function myAction(formData) {

    const name = formData.get('name')
    const description = formData.get('desc')
    const category = formData.get('category')


    // const { name, desc: description, category } = Object.fromEntries(formData);

    console.log({ name, description, category })

    addData({ name, description, category })

    revalidatePath('/')


}