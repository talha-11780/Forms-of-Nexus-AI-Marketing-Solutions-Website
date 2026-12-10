import './Login.css';
import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { DeleteServiceAxiosFunction, ViewServicesAxiosFunction } from '../Services/API';
import FormWelcome from './FormWelcome';

const deleteServiceSchema = z.object({
  serviceId: z.string().min(1, 'Please select a service'),
  confirmDelete: z
    .boolean()
    .refine((value) => value, 'Please confirm that you want to delete this service'),
});

function getErrorMessage(error) {
  const responseMessage = error.response?.data?.message ?? error.response?.data;
  return typeof responseMessage === 'string'
    ? responseMessage
    : error.message || 'Request failed. Please try again.';
}

function DeleteService() {
    const [services, setServices] = useState([]);
    const [isLoadingServices, setIsLoadingServices] = useState(true);
    const [servicesError, setServicesError] = useState('');
    const [submissionMessage, setSubmissionMessage] = useState('');
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(deleteServiceSchema),
        defaultValues: {
          serviceId: '',
          confirmDelete: false,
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
            setServicesError(getErrorMessage(error));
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

    async function onSubmit(data) {
      setSubmissionMessage('');
      try {
        const response = await DeleteServiceAxiosFunction(data);
        setSubmissionMessage(response.data?.message || 'Service deleted successfully.');
        setServices((currentServices) =>
          currentServices.filter((service) => String(service._id ?? service.id) !== data.serviceId),
        );
      } catch (error) {
        setSubmissionMessage(getErrorMessage(error));
      }
    }

    return(
        <>
        <form onSubmit={handleSubmit(onSubmit)}>
            
            <div className="d-flex justify-content-center align-items-center" style={{minHeight: "100vh"}}>
 <div className="card p-4 login-card" style={{maxWidth: "420px", width: "100%"}}>

{/* Heading */}
    <FormWelcome />
    <h2 className="text-center mb-2">Delete Service</h2>
<p className="text-center text-muted mb-4">Remove a service that is no longer offered on the website.</p>

    {servicesError && <p className="alert alert-danger" role="alert">Could not load services: {servicesError}</p>}

    <div className="mb-3">
      <label htmlFor="serviceId" className="form-label">Select Service</label>
      <select className="form-select" id="serviceId" {...register('serviceId')} disabled={isLoadingServices || services.length === 0}>
        <option value="">{isLoadingServices ? 'Loading services...' : 'Select Service to Delete'}</option>
        {services.map((service) => {
          const serviceId = String(service._id ?? service.id);
          return (
            <option key={serviceId} value={serviceId}>
              {service.serviceName} — {service.category} — ${service.price} (ID {serviceId.slice(-6)})
            </option>
          );
        })}
      </select>
      {errors.serviceId && <span className="text-danger">{errors.serviceId.message}</span>}
      {!isLoadingServices && !servicesError && services.length === 0 && (
        <span className="text-muted d-block mt-2">No services are available to delete.</span>
      )}
    </div>

{/* Confirm checkbox */}
<div className="mb-3 form-check">
  <input type="checkbox" className="form-check-input" id="confirmDelete" {...register('confirmDelete')}/>
  <label className="form-check-label" htmlFor="confirmDelete">I confirm I want to permanently delete this service.</label>
  {errors.confirmDelete && <span className="text-danger d-block">{errors.confirmDelete.message}</span>}
</div>

{/* Button */}
<button type="submit" className="btn btn-danger w-100" disabled={isSubmitting || isLoadingServices || services.length === 0}>{isSubmitting ? 'Deleting...' : 'Delete Service'}</button>
{submissionMessage && <p role="status" className="mt-3 mb-0">{submissionMessage}</p>}
  </div>
  </div>
</form>
   </> )
}

export default DeleteService;