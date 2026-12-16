'use client'

import React from 'react'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './form'
import { Input } from '@/components/ui/input'
import { UseFormReturn } from 'react-hook-form'
import { Button, ButtonProps } from '@/components/ui/button'
import {
  FaCalculator,
  FaCheck,
  FaDollarSign,
  FaEllipsis,
  FaFilePen,
  FaPersonArrowUpFromLine,
  FaPrint,
  FaQuestion,
  FaSort,
  FaSpinner,
  FaTrash,
} from 'react-icons/fa6'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'
import useApi from '@/hooks/useApi'
import { useDebounce } from 'use-debounce'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { AlertDialog, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import ConfirmDialog from '../ConfirmDialog'
import useDataStore from '@/zustand/dataStore'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { Label } from '@/components/ui/label'
import { CalendarCogIcon, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Command as CommandPrimitive } from 'cmdk'
import Link from 'next/link'

type Prop = Record<'value' | 'label', string>

export interface FormInputProp {
  multiple?: boolean
  label?: string
  setFileLink: (e: any) => void
  fileLink: string[]
  fileType: 'image' | 'document'
  showLabel?: boolean
}

interface ListItem {
  label: string
  children: Array<{
    id: string
    label: string
    method?: string
    path?: string
  }>
}

export interface FormProps {
  form: UseFormReturn<any, any, any>
  name: any
  label: string
  placeholder?: string
  type?: React.HTMLInputTypeAttribute
  autoComplete?: React.InputHTMLAttributes<HTMLInputElement>['autoComplete']
  cols?: number
  rows?: number
  step?: string
  fieldType?: 'command' | 'switch' | 'multipleCheckbox' | 'select' | 'checkbox'
  data?: {
    label: string
    value: string
    type?: string
  }[]
  onCommandSelect?: (type?: string) => void
  key?: string
  url?: string
  items?: ListItem[]
}
export interface FormButtonProp {
  label: string
  className?: string
  icon?: React.ReactNode
  loading?: boolean
}

export default function CustomFormField({
  form,
  name,
  label,
  ...props
}: FormProps) {
  const [search, setSearch] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [data, setData] = React.useState(props?.data)

  const getData = useApi({
    key: [props?.key!, props?.url!],
    method: 'GET',
    url: props?.url + `&q=${search}`,
  })?.get

  const [value] = useDebounce(search, 1000)

  React.useEffect(() => {
    if (props?.data?.length === 0 && props?.fieldType !== 'multipleCheckbox') {
      getData?.refetch()?.then(res => {
        setData(
          res?.data?.data?.map((item: { name: string; id: string; type?: string }) => ({
            label: item?.name,
            value: item?.id,
            type: item.type,
          }))
        )
      })
    }
    // eslint-disable-next-line
  }, [value])

  const items = useDataStore(state => state)?.data.find(
    item => item.id === name
  )?.data as ListItem[]

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) =>
        props?.fieldType === 'multipleCheckbox' ? (
          <FormItem className='mb-3 flex flex-col'>
            {items?.map((item, i) => (
              <div key={i} className='mb-2 gap-y-2 bg-slate-100 p-3'>
                <FormLabel className='mb-2 pb-3 font-bold text-gray-700'>
                  {item.label}
                </FormLabel>
                {item?.children?.map((child, childId) => (
                  <FormField
                    key={childId}
                    control={form.control}
                    name={name}
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={childId}
                          className='flex flex-row items-start space-x-3 space-y-0'
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(child.id)}
                              onCheckedChange={checked => {
                                return checked
                                  ? field.onChange([...field.value, child.id])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value: string) => value !== child.id
                                      )
                                    )
                              }}
                            />
                          </FormControl>
                          <FormLabel className='text-sm font-normal'>
                            {child?.method || child?.path} {child.label}
                          </FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </div>
            ))}

            <FormMessage className='text-xs' />
          </FormItem>
        ) : props?.fieldType === 'checkbox' ? (
          <FormItem className='mb-3 flex flex-row items-start space-x-3 space-y-0 rounded-md border p-3'>
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className='space-y-1 leading-none'>
              <FormLabel>{label}</FormLabel>
            </div>
          </FormItem>
        ) : (
          <FormItem className='mb-3 flex flex-col'>
            <FormLabel className='text-gray-700'>{label}</FormLabel>

            {props?.fieldType === 'command' ? (
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant='outline'
                      role='combobox'
                      aria-expanded={open}
                      className={cn(
                        'w-full justify-between',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value
                        ? data?.find(item => item.value === field.value)?.label
                        : 'Select item'}
                      <FaSort className='ml-2 h-4 w-4 shrink-0 opacity-50' />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent align='start' className='w-full p-0'>
                  <Command shouldFilter={true}>
                    <CommandInput
                      onValueChange={setSearch}
                      value={search}
                      placeholder='Search item...'
                      className='h-9'
                    />
                    <CommandEmpty>
                      {getData?.isFetching ? 'Loading...' : 'No item found.'}
                    </CommandEmpty>
                    <CommandGroup>
                      <CommandList>
                        {data?.map(item => (
                          <CommandItem
                            value={item.label}
                            key={item.value}
                            onSelect={() => {
                              form.setValue(name, item.value)
                              props.onCommandSelect?.(item.type)
                              setOpen(false)
                            }}
                          >
                            {item.label}

                            <FaCheck
                              className={cn(
                                'ml-auto h-4 w-4',
                                item.value === field.value
                                  ? 'opacity-100'
                                  : 'opacity-0'
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandList>
                    </CommandGroup>
                  </Command>
                </PopoverContent>
              </Popover>
            ) : props?.fieldType === 'switch' ? (
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            ) : props?.fieldType === 'select' ? (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder='Select item' />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {props?.data?.map(item => (
                    <SelectItem key={item.value} value={item?.value}>
                      {item?.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <FormControl>
                {props.cols && props.rows ? (
                  <Textarea {...field} {...props} />
                ) : (
                  <Input {...field} {...props} />
                )}
              </FormControl>
            )}

            <FormMessage className='text-xs' />
          </FormItem>
        )
      }
    />
  )
}

export const FormButton = ({
  label,
  className,
  type = 'submit',
  onClick,
  icon,
  loading,
  ...props
}: FormButtonProp & ButtonProps) => {
  return (
    <Button
      disabled={loading}
      type={type}
      onClick={onClick}
      className={`${loading ? 'bg-gray-500' : ''} ${className}`}
      {...props}
    >
      {loading ? (
        <FaSpinner className='mr-1 animate-spin' />
      ) : (
        icon && <span className='mr-1'>{icon}</span>
      )}

      {label?.includes('-')
        ? label?.split('-')?.map((item, index) => (
            <span key={index} className='line-clamp-1'>
              {item}
            </span>
          ))
        : label}
    </Button>
  )
}

export const ActionButton = ({
  editHandler,
  isPending,
  deleteHandler,
  original,
  handleUpdate,
  upgradeClass,
  navigateToExam,
  source,
  printHandler,
  generateTuitionFeeHandler,
}: {
  editHandler?: (item: any) => void
  isPending?: boolean
  deleteHandler?: (item: any) => void
  generateTuitionFeeHandler?: (item: any) => void
  modal?: string
  original?: any
  formChildren?: React.ReactNode
  upgradeClass?: (id: string) => void
  navigateToExam?: boolean
  source?: string
  printHandler?: (item: any) => void
  handleUpdate?: ({
    id,
    status,
  }: {
    id: string
    status: 'PAID' | 'UNPAID'
  }) => void
}) => {
  const { setDialogOpen } = useDataStore(state => state)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' className='h-8 w-8 border-none p-0'>
          <span className='sr-only'>Open menu</span>
          <FaEllipsis className='h-4 w-4' />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        {upgradeClass && original.status === 'ACTIVE' && (
          <DropdownMenuItem
            disabled={isPending}
            onClick={() => upgradeClass(original.id)}
          >
            <FaPersonArrowUpFromLine /> <span className='mx-1'> Upgrade</span>
          </DropdownMenuItem>
        )}

        {printHandler && original?.paymentStatus === 'PAID' && (
          <DropdownMenuItem
            disabled={isPending}
            onClick={() => {
              printHandler(original)
              setDialogOpen(true)
            }}
          >
            <FaPrint /> <span className='mx-1'> Print</span>
          </DropdownMenuItem>
        )}

        {source === 'assign-subject' && (
          <Link href={`/attendances/${original.id}`}>
            <DropdownMenuItem disabled={isPending}>
              <FaCalculator /> <span className='mx-1'> Attendance</span>
            </DropdownMenuItem>
          </Link>
        )}

        {navigateToExam && (
          <Link
            href={`/examination/${original.id}?student=${original.studentId}`}
          >
            <DropdownMenuItem disabled={isPending}>
              <FaQuestion /> <span className='mx-1'> Exam</span>
            </DropdownMenuItem>
          </Link>
        )}

        {handleUpdate && (
          <DropdownMenuItem
            disabled={isPending}
            className={original.paymentStatus === 'PAID' ? 'text-red-500' : ''}
            onClick={() =>
              handleUpdate({
                id: original.id,
                status: original.paymentStatus === 'PAID' ? 'UNPAID' : 'PAID',
              })
            }
          >
            <FaDollarSign />
            <span>
              {' '}
              {original.paymentStatus === 'PAID' ? 'Unpaid' : 'Paid'}
            </span>
          </DropdownMenuItem>
        )}

        {editHandler && !['PASSED', 'GRADUATED'].includes(original.status) && (
          <DropdownMenuItem
            disabled={isPending}
            onClick={() => {
              editHandler(original)
              setDialogOpen(true)
            }}
          >
            <FaFilePen /> <span className='mx-1'> Edit</span>
          </DropdownMenuItem>
        )}

        <div className='flex flex-col'>
          {generateTuitionFeeHandler &&
            ['ACTIVE'].includes(original.status) && (
              <AlertDialog>
                <AlertDialogTrigger>
                  <div className='flex h-8 w-full min-w-32 items-center justify-start gap-x-1 rounded px-2 text-sm hover:bg-slate-100'>
                    {isPending ? (
                      <>
                        <FaSpinner className='mr-1 animate-spin' />
                        Loading
                      </>
                    ) : (
                      <div className='flex items-center gap-x-1'>
                        <CalendarCogIcon size={16} /> Re-generate
                      </div>
                    )}
                  </div>
                </AlertDialogTrigger>
                <ConfirmDialog
                  onClick={() => generateTuitionFeeHandler(original)}
                  message='Are you sure you want to generate tuition fee for this student?'
                />
              </AlertDialog>
            )}

          {deleteHandler &&
            !['PASSED', 'GRADUATED'].includes(original.status) && (
              <AlertDialog>
                <AlertDialogTrigger>
                  <div className='flex h-8 w-full min-w-32 items-center justify-start gap-x-1 rounded px-2 text-sm text-red-500 hover:bg-slate-100'>
                    {isPending ? (
                      <>
                        <FaSpinner className='mr-1 animate-spin' />
                        Loading
                      </>
                    ) : (
                      <>
                        <FaTrash /> Delete
                      </>
                    )}
                  </div>
                </AlertDialogTrigger>
                <ConfirmDialog onClick={() => deleteHandler(original.id)} />
              </AlertDialog>
            )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const Upload = ({
  multiple = false,
  label,
  setFileLink,
  fileLink,
  fileType,
  showLabel = true,
  ...props
}: FormInputProp) => {
  const [file, setFile] = React.useState<string[]>([])

  const uploadApi = useApi({
    key: ['upload'],
    method: 'POST',
    url: `uploads?type=${fileType}`,
  })?.post

  React.useEffect(() => {
    if (file?.length > 0) {
      const formData = new FormData()

      for (let i = 0; i < file.length; i++) {
        formData.append('file', file[i])
      }

      uploadApi
        ?.mutateAsync(formData)
        .then(res => {
          const urls = res.data?.map((item: any) => item.url)

          if (multiple) {
            setFileLink([...fileLink, ...urls])
          } else {
            setFileLink(urls)
          }
        })
        .catch(err => err)
    }
    // eslint-disable-next-line
  }, [file])

  return (
    <div className='w-full'>
      {label && showLabel && (
        <Label className='label' htmlFor={label?.replace(/\s+/g, '-')}>
          {label}
        </Label>
      )}

      <Input
        disabled={Boolean(uploadApi?.isPending)}
        multiple={multiple}
        type='file'
        id='formFile'
        onChange={(e: any) =>
          setFile(multiple ? e.target.files : [e.target.files[0]])
        }
        {...props}
      />
      {uploadApi?.isPending && (
        <div className='flex items-center justify-start'>
          <span className='loading loading-spinner loading-sm'> </span>
          <span className='ms-2 text-sm text-gray-500'>
            {fileType} is uploading
          </span>
        </div>
      )}
      {uploadApi?.isError && (
        <span className='mt-1 text-xs text-red-500'>
          {`${uploadApi?.error}` || `${fileType} upload failed`}
        </span>
      )}
      {uploadApi?.isSuccess && (
        <span className='mt-1 text-xs text-green-500'>
          {uploadApi?.data?.message}
        </span>
      )}
    </div>
  )
}

export const MultiSelect = ({
  data,
  selected,
  setSelected,
  label,
  form,
  name,
}: {
  data: Prop[]
  selected: Prop[]
  setSelected: React.Dispatch<React.SetStateAction<Prop[]>>
  label?: string
  form?: UseFormReturn<any>
  name: string
  edit?: boolean
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [open, setOpen] = React.useState(false)
  // const [selected, setSelected] = React.useState<Prop[]>([])
  const [inputValue, setInputValue] = React.useState('')

  const handleUnselect = React.useCallback((item: Prop) => {
    setSelected(prev => prev.filter(s => s.value !== item.value))
    // eslint-disable-next-line
  }, [])

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const input = inputRef.current
      if (input) {
        if (e.key === 'Delete' || e.key === 'Backspace') {
          if (input.value === '') {
            setSelected(prev => {
              const newSelected = [...prev]
              newSelected.pop()
              return newSelected
            })
          }
        }
        // This is not a default behaviour of the <input /> field
        if (e.key === 'Escape') {
          input.blur()
        }
      }
    },
    // eslint-disable-next-line
    []
  )

  const selectables = data?.filter(item => !selected.includes(item))

  React.useEffect(() => {
    if (form) {
      form.setValue(
        name,
        selected.map(item => item.value)
      )
    }
    // eslint-disable-next-line
  }, [selected, form])

  return (
    <React.Fragment>
      {label && <Label className='mb-2'>{label}</Label>}

      <Command
        onKeyDown={handleKeyDown}
        className='mb-2 overflow-visible bg-transparent'
      >
        <div className='bg-whites group rounded-md border border-input px-3 py-2 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2'>
          <div className='flex flex-wrap gap-1'>
            {selected.map(item => {
              return (
                <Badge key={item.value} variant='secondary'>
                  {item.label}
                  <button
                    className='ml-1 rounded-full outline-hidden ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2'
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        handleUnselect(item)
                      }
                    }}
                    onMouseDown={e => {
                      e.preventDefault()
                      e.stopPropagation()
                    }}
                    onClick={() => handleUnselect(item)}
                  >
                    <X className='h-3 w-3 text-muted-foreground hover:text-foreground' />
                  </button>
                </Badge>
              )
            })}
            {/* Avoid having the "Search" Icon */}
            <CommandPrimitive.Input
              ref={inputRef}
              value={inputValue}
              onValueChange={setInputValue}
              onBlur={() => setOpen(false)}
              onFocus={() => setOpen(true)}
              placeholder='Select items...'
              className='ml-2 flex-1 bg-transparent outline-hidden placeholder:text-muted-foreground'
            />
          </div>
        </div>
        <div className='relative mt-2'>
          {open && selectables.length > 0 ? (
            <div className='absolute top-0 z-10 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-hidden animate-in'>
              <CommandGroup className='h-full overflow-auto'>
                <CommandList>
                  {selectables.map(item => {
                    return (
                      <CommandItem
                        key={item.value}
                        onMouseDown={e => {
                          e.preventDefault()
                          e.stopPropagation()
                        }}
                        onSelect={value => {
                          setInputValue('')
                          setSelected(prev => [...prev, item])
                        }}
                        className={'cursor-pointer'}
                      >
                        {item.label}
                      </CommandItem>
                    )
                  })}
                </CommandList>
              </CommandGroup>
            </div>
          ) : null}
        </div>
      </Command>
      <FormMessage className='-mt-2 mb-2 text-xs'>
        {form?.formState.errors?.[name]?.message as string}
      </FormMessage>
    </React.Fragment>
  )
}
