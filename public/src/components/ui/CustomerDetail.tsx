import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, Trash2, MapPin, Phone, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

// Mock data - in real app this would come from API
const mockCustomer = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  phoneNumber: "+1-555-0123",
  addresses: [
    {
      id: 1,
      addressDetails: "123 Main St, Apt 4B",
      city: "New York",
      state: "NY",
      pinCode: "10001",
    },
    {
      id: 2,
      addressDetails: "456 Oak Avenue",
      city: "Brooklyn",
      state: "NY",
      pinCode: "11201",
    },
  ],
};

export const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  // In real app, fetch customer data based on id
  const customer = mockCustomer;

  const handleDeleteCustomer = () => {
    // In real app, show confirmation dialog and delete via API
    toast({
      title: "Customer Deleted",
      description: "Customer has been removed from the database.",
      variant: "destructive",
    });
    navigate("/customers");
  };

  const handleDeleteAddress = (addressId: number) => {
    // In real app, delete address via API
    toast({
      title: "Address Deleted",
      description: "Address has been removed.",
    });
  };

  if (!customer) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-2">Customer Not Found</h2>
        <p className="text-muted-foreground mb-4">
          The customer you're looking for doesn't exist.
        </p>
        <Button asChild>
          <Link to="/customers">Back to Customers</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => navigate("/customers")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Customers
          </Button>
          <div>
            <h1 className="text-3xl font-bold">
              {customer.firstName} {customer.lastName}
            </h1>
            <p className="text-muted-foreground mt-1">
              Customer ID: #{customer.id}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild variant="outline">
            <Link to={`/customers/${customer.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Customer
            </Link>
          </Button>
          <Button variant="destructive" onClick={handleDeleteCustomer}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Customer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Information */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-1">Full Name</h4>
                <p className="text-lg">
                  {customer.firstName} {customer.lastName}
                </p>
              </div>
              <Separator />
              <div>
                <h4 className="font-semibold mb-1">Phone Number</h4>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-mono">{customer.phoneNumber}</span>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="font-semibold mb-1">Address Count</h4>
                <Badge
                  variant={
                    customer.addresses.length === 1 ? "secondary" : "default"
                  }
                >
                  {customer.addresses.length}{" "}
                  {customer.addresses.length === 1 ? "Address" : "Addresses"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Addresses */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Addresses</CardTitle>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Address
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {customer.addresses.map((address, index) => (
                <div
                  key={address.id}
                  className="border rounded-lg p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">Address {index + 1}</Badge>
                      {index === 0 && <Badge>Primary</Badge>}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteAddress(address.id)}
                        disabled={customer.addresses.length === 1}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-sm text-muted-foreground mb-1">
                        Address
                      </h5>
                      <p>{address.addressDetails}</p>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm text-muted-foreground mb-1">
                        Location
                      </h5>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span>
                          {address.city}, {address.state} {address.pinCode}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {customer.addresses.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="font-semibold mb-2">No Addresses Found</h3>
                  <p className="mb-4">
                    This customer doesn't have any addresses yet.
                  </p>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Address
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
