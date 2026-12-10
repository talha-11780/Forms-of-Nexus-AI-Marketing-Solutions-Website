import './Login.css';
import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { EditServiceAxiosFunction, ViewServicesAxiosFunction } from '../Services/API';
import { useFormSubmission } from '../Services/useFormSubmission';
import FormWelcome from './FormWelcome';

const serviceOptions = [
  'lead-generation',
  'sales-automation',
  'marketing-automation',
  'customer-support',
];

const editServiceSchema = z.object({
  serviceSelect: z.enum(serviceOptions, {
    error: 'Please select a service',
  }),

  serviceName: z
    .string()
    .trim()
    .min(3, 'Service name must be at least 3 characters')
    .max(100, 'Service name is too long'),

  serviceDescription: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description cannot exceed 500 characters'),

  price: z
    .number({ error: 'Price is required' })
    .positive('Price must be greater than 0'),
});

function EditService(){
    const { submissionMessage, submitForm } = useFormSubmission();
    const [services, setServices] = useState([]);
    const [isLoadingServices, setIsLoadingServices] = useState(true);
    const [servicesError, setServicesError] = useState('');
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setValue,
        watch,
    } = useForm({
        resolver: zodResolver(editServiceSchema),
        defaultValues: {
          serviceSelect: '',
          serviceName: '',
          serviceDescription: '',
          price: 0,
        },
    });

    useEffect(() => {
      let isMounted = true;

      async function loadServices() {
        try {
          const response = await ViewServicesAxiosFunction();
          const currentServices = response.data.services;
          if (!Array.isArray(currentServices)) {
            throw new Error('The services API returned an unexpected response.');
          }

          if (isMounted) {
            setServices(currentServices);
            setServicesError('');
          }
        } catch (error) {
          if (isMounted) {
            const responseMessage = error.response?.data?.message ?? error.message;
            setServicesError(typeof responseMessage === 'string' ? responseMessage : 'Unable to load services.');
          }
        } finally {
          if (isMounted) {
            setIsLoadingServices(false);
          }
        }
      }

      loadServices();

      return () => {
        isMounted = false;
      };
    }, []);

    const selectedServiceValue = watch('serviceSelect');

    useEffect(() => {
      if (!selectedServiceValue) {
        return;
      }

      const matchedService = services.find(
        (service) => String(service.category ?? service.serviceSelect) === selectedServiceValue,
      );

      if (!matchedService) {
        return;
      }

      setValue('serviceName', matchedService.serviceName ?? '');
      setValue('serviceDescription', matchedService.serviceDescription ?? '');
      setValue('price', Number(matchedService.price ?? 0));
    }, [selectedServiceValue, services, setValue]);

    async function onSubmit(data) {
      console.log("Form submitted.", data);
      await submitForm(EditServiceAxiosFunction, data, 'Service updated successfully.');
    }

    return(
        <>
        <form onSubmit={handleSubmit(onSubmit)}>
            
            <div className="d-flex justify-content-center align-items-center" style={{minHeight: "100vh"}}>
 <div className="card p-4 login-card" style={{maxWidth: "420px", width: "100%"}}>

{/* Heading */}
    <FormWelcome />
    <h2 className="text-center mb-2">Edit Service</h2>
<p className="text-center text-muted mb-4">Update the details of an existing service.</p>

{servicesError && <p className="alert alert-danger" role="alert">Could not load services: {servicesError}</p>}

{/* Select Service */}
<div className="mb-3">
  <label htmlFor="serviceSelect" className="form-label">Select Service</label>
  <select className="form-select" id="serviceSelect" disabled={isLoadingServices || services.length === 0} {...register('serviceSelect')}>
    <option value="">{isLoadingServices ? 'Loading services...' : 'Select Service to Edit'}</option>
    {services.map((service) => (
      <option key={service._id ?? service.id ?? service.category} value={service.category ?? service.serviceSelect}>
        {service.serviceName}
      </option>
    ))}
  </select>
  {errors.serviceSelect && <span className="text-danger">{errors.serviceSelect.message}</span>}
</div>

{/* Service Name */}
<div className="mb-3">
  <label htmlFor="serviceName" className="form-label">Service Name</label>
  <input type="text" className="form-control" id="serviceName" placeholder="Update service name" {...register('serviceName')}/>
  {errors.serviceName && <span className="text-danger">{errors.serviceName.message}</span>}
</div>

{/* Description */}
<div className="mb-3">
  <label htmlFor="serviceDescription" className="form-label">Service Description</label>
  <textarea className="form-control" id="serviceDescription" rows="4" placeholder="Update description..." {...register('serviceDescription')}></textarea>
  {errors.serviceDescription && <span className="text-danger">{errors.serviceDescription.message}</span>}
</div>

{/* Price */}
<div className="mb-3">
  <label htmlFor="price" className="form-label">Starting Price</label>
  <input type="number" className="form-control" id="price" placeholder="Update price in USD" {...register('price', { valueAsNumber: true })}/>
  {errors.price && <span className="text-danger">{errors.price.message}</span>}
</div>

{/* Button */}
<button type="submit" className="btn login-btn" disabled={isSubmitting || isLoadingServices || services.length === 0}>{isSubmitting ? 'Saving...' : 'Save Changes'}</button>
{submissionMessage && <p role="status" className="mt-3 mb-0">{submissionMessage}</p>}
  </div>
  </div>
</form>
   </> )
}

export default EditService;