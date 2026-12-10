import { useEffect, useState } from 'react';
import { ViewServicesAxiosFunction } from '../Services/API';

const REFRESH_INTERVAL = 5000;

function ViewServices() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    let isMounted = true;
    let timeoutId;

    async function loadServices() {
      try {
        const response = await ViewServicesAxiosFunction();
        const currentServices = response.data.services;
        if (!Array.isArray(currentServices)) {
          throw new Error('The services API returned an unexpected response.');
        }

        if (isMounted) {
          setServices(currentServices);
          setErrorMessage('');
          setLastUpdated(new Date());
        }
      } catch (error) {
        if (isMounted) {
          const responseMessage = error.response?.data?.message;
          setErrorMessage(
            typeof responseMessage === 'string'
              ? responseMessage
              : error.message || 'Unable to load services.',
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
          timeoutId = window.setTimeout(loadServices, REFRESH_INTERVAL);
        }
      }
    }

    loadServices();

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h2 mb-1">Services</h1>
          <p className="text-muted mb-0">The list refreshes automatically every 5 seconds.</p>
        </div>
        {lastUpdated && (
          <small className="text-muted" role="status">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </small>
        )}
      </div>

      {errorMessage && (
        <div className="alert alert-danger" role="alert">
          Could not load services: {errorMessage}
        </div>
      )}

      {isLoading ? (
        <p role="status">Loading services...</p>
      ) : services.length === 0 && !errorMessage ? (
        <p className="text-muted">No services found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead>
              <tr>
                <th scope="col">Service</th>
                <th scope="col">Category</th>
                <th scope="col">Description</th>
                <th scope="col">Price</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service, index) => (
                <tr key={service.id ?? service._id ?? service.category ?? index}>
                  <td>{service.serviceName}</td>
                  <td>{service.category}</td>
                  <td>{service.serviceDescription}</td>
                  <td>{service.price}</td>
                  <td>{service.isActive ? 'Active' : 'Inactive'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default ViewServices;
