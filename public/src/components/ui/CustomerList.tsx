import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

interface Address {
  id?: number;
  addressDetails: string;
  city: string;
  state: string;
  pinCode: string;
}

interface CustomerFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  addresses: Address[];
}

export const CustomerForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState<CustomerFormData>({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    addresses: [{ addressDetails: "", city: "", state: "", pinCode: "" }],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Invalid phone number format";
    }

    formData.addresses.forEach((address, index) => {
      if (!address.addressDetails.trim()) {
        newErrors[`addresses.${index}.addressDetails`] =
          "Address details are required";
      }
      if (!address.city.trim()) {
        newErrors[`addresses.${index}.city`] = "City is required";
      }
      if (!address.state.trim()) {
        newErrors[`addresses.${index}.state`] = "State is required";
      }
      if (!address.pinCode.trim()) {
        newErrors[`addresses.${index}.pinCode`] = "PIN code is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors below",
        variant: "destructive",
      });
      return;
    }

    // Simulate API call
    console.log("Submitting customer data:", formData);

    toast({
      title: isEditing ? "Customer Updated" : "Customer Created",
      description: `${formData.firstName} ${formData.lastName} has been ${
        isEditing ? "updated" : "created"
      } successfully.`,
    });

    navigate("/customers");
  };

  const addAddress = () => {
    setFormData((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        { addressDetails: "", city: "", state: "", pinCode: "" },
      ],
    }));
  };

  const removeAddress = (index: number) => {
    if (formData.addresses.length > 1) {
      setFormData((prev) => ({
        ...prev,
        addresses: prev.addresses.filter((_, i) => i !== index),
      }));
    }
  };

  const updateAddress = (
    index: number,
    field: keyof Address,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      addresses: prev.addresses.map((addr, i) =>
        i === index ? { ...addr, [field]: value } : addr
      ),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => navigate("/customers")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Customers
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {isEditing ? "Edit Customer" : "Create New Customer"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isEditing
              ? "Update customer information and addresses"
              : "Add a new customer to your database"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <Label htmlFor="firstName" className="form-label">
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      firstName: e.target.value,
                    }))
                  }
                  className={errors.firstName ? "border-destructive" : ""}
                />
                {errors.firstName && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div className="form-group">
                <Label htmlFor="lastName" className="form-label">
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      lastName: e.target.value,
                    }))
                  }
                  className={errors.lastName ? "border-destructive" : ""}
                />
                {errors.lastName && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>
            <div className="form-group">
              <Label htmlFor="phoneNumber" className="form-label">
                Phone Number *
              </Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    phoneNumber: e.target.value,
                  }))
                }
                placeholder="+1-555-0123"
                className={errors.phoneNumber ? "border-destructive" : ""}
              />
              {errors.phoneNumber && (
                <p className="text-sm text-destructive mt-1">
                  {errors.phoneNumber}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Addresses */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Addresses</CardTitle>
            <Button type="button" variant="outline" onClick={addAddress}>
              <Plus className="h-4 w-4 mr-2" />
              Add Address
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {formData.addresses.map((address, index) => (
              <div key={index} className="space-y-4">
                {index > 0 && <Separator />}
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Address {index + 1}</h4>
                  {formData.addresses.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => removeAddress(index)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>

                <div className="form-group">
                  <Label className="form-label">Address Details *</Label>
                  <Input
                    value={address.addressDetails}
                    onChange={(e) =>
                      updateAddress(index, "addressDetails", e.target.value)
                    }
                    placeholder="Street, building, apartment..."
                    className={
                      errors[`addresses.${index}.addressDetails`]
                        ? "border-destructive"
                        : ""
                    }
                  />
                  {errors[`addresses.${index}.addressDetails`] && (
                    <p className="text-sm text-destructive mt-1">
                      {errors[`addresses.${index}.addressDetails`]}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="form-group">
                    <Label className="form-label">City *</Label>
                    <Input
                      value={address.city}
                      onChange={(e) =>
                        updateAddress(index, "city", e.target.value)
                      }
                      className={
                        errors[`addresses.${index}.city`]
                          ? "border-destructive"
                          : ""
                      }
                    />
                    {errors[`addresses.${index}.city`] && (
                      <p className="text-sm text-destructive mt-1">
                        {errors[`addresses.${index}.city`]}
                      </p>
                    )}
                  </div>
                  <div className="form-group">
                    <Label className="form-label">State *</Label>
                    <Input
                      value={address.state}
                      onChange={(e) =>
                        updateAddress(index, "state", e.target.value)
                      }
                      className={
                        errors[`addresses.${index}.state`]
                          ? "border-destructive"
                          : ""
                      }
                    />
                    {errors[`addresses.${index}.state`] && (
                      <p className="text-sm text-destructive mt-1">
                        {errors[`addresses.${index}.state`]}
                      </p>
                    )}
                  </div>
                  <div className="form-group">
                    <Label className="form-label">PIN Code *</Label>
                    <Input
                      value={address.pinCode}
                      onChange={(e) =>
                        updateAddress(index, "pinCode", e.target.value)
                      }
                      className={
                        errors[`addresses.${index}.pinCode`]
                          ? "border-destructive"
                          : ""
                      }
                    />
                    {errors[`addresses.${index}.pinCode`] && (
                      <p className="text-sm text-destructive mt-1">
                        {errors[`addresses.${index}.pinCode`]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/customers")}
          >
            Cancel
          </Button>
          <Button type="submit">
            <Save className="h-4 w-4 mr-2" />
            {isEditing ? "Update Customer" : "Create Customer"}
          </Button>
        </div>
      </form>
    </div>
  );
};
