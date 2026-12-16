'use client'
import React, { useEffect, use } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import useUserInfoStore from '@/zustand/userStore'
import useApi from '@/hooks/useApi'
import FormContainer from '@/components/FormContainer'
import { useRouter } from 'next/navigation'

import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Form } from '@/components/ui/form'
import CustomFormField, { FormButton } from '@/components/ui/CustomForm'

const Reset = (
  props: {
    params: Promise<{
      token: string
    }>
  }
) => {
  const params = use(props.params)
  const router = useRouter()
  const { token } = params
  const { userInfo } = useUserInfoStore(state => state)

  const postApi = useApi({
    key: ['reset-password'],
    method: 'POST',
    url: `auth/reset-password`,
  })?.post
  const requestError: unknown = postApi?.error

  const FormSchema = z
    .object({
      password: z.string().min(6),
      confirmPassword: z.string().min(6),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: 'Passwords do not match',
      path: ['confirmPassword'],
    })

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  function onSubmit(values: z.infer<typeof FormSchema>) {
    const password = values.password
    postApi?.mutate({ password, resetToken: token })
  }

  useEffect(() => {
    if (postApi?.isSuccess) {
      form.reset()
      router.push('/auth/login')
    }
    // eslint-disable-next-line
  }, [postApi?.isSuccess, form.reset, router])

  useEffect(() => {
    userInfo.id && router.push('/')
  }, [router, userInfo.id])

  return (
    <FormContainer title='Reset Password' size='wide'>
      <p className='mb-6 text-sm text-muted-foreground'>
        Choose a new password with at least 6 characters.
      </p>
      {postApi?.isError && (
        <div
          role='alert'
          className='mb-5 space-y-2 rounded-md bg-red-50 p-3 text-sm text-red-900'
        >
          <p>
            {typeof requestError === 'string'
              ? requestError
              : 'Could not reset your password. Please try again.'}
          </p>
          <Link
            href='/auth/forgot-password'
            className='inline-block font-medium underline'
          >
            Request a new reset link
          </Link>
        </div>
      )}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='space-y-5 [&_input]:h-12 [&_input]:text-base'
        >
          <CustomFormField
            form={form}
            name='password'
            label='New Password'
            type='password'
            autoComplete='new-password'
          />

          <CustomFormField
            form={form}
            name='confirmPassword'
            label='Confirm Password'
            type='password'
            autoComplete='new-password'
          />

          <FormButton
            loading={postApi?.isPending}
            label='Reset Password'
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

export default Reset
