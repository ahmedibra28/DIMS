'use client'
import React, { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import useUserInfoStore from '@/zustand/userStore'
import useApi from '@/hooks/useApi'
import FormContainer from '@/components/FormContainer'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form } from '@/components/ui/form'
import CustomFormField, { FormButton } from '@/components/ui/CustomForm'

const Page = () => {
  const router = useRouter()
  const { userInfo } = useUserInfoStore(state => state)

  const FormSchema = z.object({
    email: z.string().email(),
  })

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: '',
    },
  })

  function onSubmit(values: z.infer<typeof FormSchema>) {
    postApi?.mutate(values)
  }
  const postApi = useApi({
    key: ['forgot-password'],
    method: 'POST',
    url: `auth/forgot-password`,
  })?.post
  const requestError: unknown = postApi?.error

  useEffect(() => {
    postApi?.isSuccess && form.reset()
    // eslint-disable-next-line
  }, [postApi?.isSuccess, form.reset])

  useEffect(() => {
    userInfo.id && router.push('/')
  }, [router, userInfo.id])

  return (
    <FormContainer title='Forgot Password' size='wide'>
      <p className='mb-6 text-sm text-muted-foreground'>
        Enter the email address for your DIMS account to receive a reset link.
      </p>
      {postApi?.isSuccess && (
        <p
          role='status'
          className='mb-5 rounded-md bg-green-50 p-3 text-sm text-green-900'
        >
          {postApi.data?.message || 'Check your email for the reset link.'}
        </p>
      )}
      {postApi?.isError && (
        <p
          role='alert'
          className='mb-5 rounded-md bg-red-50 p-3 text-sm text-red-900'
        >
          {typeof requestError === 'string'
            ? requestError
            : 'Could not send a reset link. Please try again.'}
        </p>
      )}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='space-y-5 [&_input]:h-12 [&_input]:text-base'
        >
          <CustomFormField
            form={form}
            name='email'
            label='Email'
            placeholder='Enter email'
            type='email'
            autoComplete='email'
          />

          <FormButton
            loading={postApi?.isPending}
            label='Send Reset Link'
            className='h-12 w-full text-base'
          />
        </form>
      </Form>
      <Link
        href='/auth/login'
        className='mt-5 inline-block text-sm text-primary underline-offset-4 hover:underline'
      >
        Back to Sign In
      </Link>
    </FormContainer>
  )
}

export default Page
