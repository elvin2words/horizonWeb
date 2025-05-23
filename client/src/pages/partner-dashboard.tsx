import { useEffect, useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Hotel, Activity, Booking } from "@shared/schema";

const PartnerDashboard = () => {
  const { t } = useTranslation();
  const [partnerId] = useState(1); // For MVP, hardcoded to the default partner ID

  // Fetch listings
  const { data: hotels, isLoading: hotelsLoading } = useQuery<Hotel[]>({ 
    queryKey: ['/api/hotels'],
    select: (data) => data.filter(hotel => hotel.partnerId === partnerId)
  });

  const { data: activities, isLoading: activitiesLoading } = useQuery<Activity[]>({ 
    queryKey: ['/api/activities'],
    select: (data) => data.filter(activity => activity.partnerId === partnerId)
  });

  // Fetch bookings
  const { data: bookings, isLoading: bookingsLoading } = useQuery<Booking[]>({ 
    queryKey: [`/api/partners/${partnerId}/bookings`]
  });

  // Set proper page title
  useEffect(() => {
    document.title = `${t("common.partnerDashboard")} - ${t("common.appName")}`;
  }, [t]);

  const updateBookingStatus = useMutation({
    mutationFn: async ({ id, status }: { id: number, status: string }) => {
      const response = await apiRequest('PATCH', `/api/bookings/${id}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: [`/api/partners/${partnerId}/bookings`] });
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return "bg-yellow-200 text-yellow-900";
      case 'confirmed':
        return "bg-blue-200 text-blue-900";
      case 'completed':
        return "bg-green-200 text-green-900";
      case 'cancelled':
        return "bg-red-200 text-red-900";
      default:
        return "bg-gray-200 text-gray-900";
    }
  };

  return (
    <div className="container mx-auto px-4">
      <div className="py-8">
        <h1 className="text-3xl font-bold text-neutral mb-4">{t("partnerDashboard.title")}</h1>
        <p className="text-gray-600 mb-8">{t("partnerDashboard.subtitle")}</p>

        <Tabs defaultValue="listings">
          <TabsList className="mb-6">
            <TabsTrigger value="listings">{t("partnerDashboard.listings")}</TabsTrigger>
            <TabsTrigger value="bookings">{t("partnerDashboard.bookings")}</TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>{t("partnerDashboard.listings")}</CardTitle>
                  <Button variant="default">{t("partnerDashboard.addNew")}</Button>
                </div>
              </CardHeader>
              <CardContent>
                {hotelsLoading || activitiesLoading ? (
                  <div className="text-center py-6">{t("common.loading")}</div>
                ) : (
                  <>
                    <h3 className="text-lg font-medium mb-4">{t("bookings.hotels")}</h3>
                    {hotels && hotels.length > 0 ? (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>{t("bookings.hotel.name")}</TableHead>
                            <TableHead>{t("bookings.hotel.price")}</TableHead>
                            <TableHead>{t("bookings.hotel.actions")}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {hotels.map((hotel) => (
                            <TableRow key={hotel.id}>
                              <TableCell>{hotel.id}</TableCell>
                              <TableCell>{hotel.name}</TableCell>
                              <TableCell>${hotel.price}</TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  <Button variant="outline" size="sm">{t("partnerDashboard.edit")}</Button>
                                  <Button variant="destructive" size="sm">{t("partnerDashboard.delete")}</Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="text-center py-4 text-gray-500">{t("partnerDashboard.noListings")}</div>
                    )}

                    <h3 className="text-lg font-medium my-6">{t("bookings.activities")}</h3>
                    {activities && activities.length > 0 ? (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>{t("bookings.activity.name")}</TableHead>
                            <TableHead>{t("bookings.activity.price")}</TableHead>
                            <TableHead>{t("bookings.activity.actions")}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {activities.map((activity) => (
                            <TableRow key={activity.id}>
                              <TableCell>{activity.id}</TableCell>
                              <TableCell>{activity.name}</TableCell>
                              <TableCell>${activity.price}</TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  <Button variant="outline" size="sm">{t("partnerDashboard.edit")}</Button>
                                  <Button variant="destructive" size="sm">{t("partnerDashboard.delete")}</Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="text-center py-4 text-gray-500">{t("partnerDashboard.noListings")}</div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle>{t("partnerDashboard.bookings")}</CardTitle>
              </CardHeader>
              <CardContent>
                {bookingsLoading ? (
                  <div className="text-center py-6">{t("common.loading")}</div>
                ) : bookings && bookings.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>{t("bookings.type")}</TableHead>
                        <TableHead>{t("bookings.date")}</TableHead>
                        <TableHead>{t("bookings.guests")}</TableHead>
                        <TableHead>{t("bookings.total")}</TableHead>
                        <TableHead>{t("bookings.status")}</TableHead>
                        <TableHead>{t("bookings.actions")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell>{booking.id}</TableCell>
                          <TableCell>{booking.itemType}</TableCell>
                          <TableCell>{new Date(booking.startDate).toLocaleDateString()}</TableCell>
                          <TableCell>{booking.guests}</TableCell>
                          <TableCell>${booking.totalPrice}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(booking.status)}>
                              {t(`partnerDashboard.status.${booking.status}`)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <select 
                              className="p-1 border rounded text-sm"
                              value={booking.status}
                              onChange={(e) => updateBookingStatus.mutate({ id: booking.id, status: e.target.value })}
                            >
                              <option value="pending">{t("partnerDashboard.status.pending")}</option>
                              <option value="confirmed">{t("partnerDashboard.status.confirmed")}</option>
                              <option value="completed">{t("partnerDashboard.status.completed")}</option>
                              <option value="cancelled">{t("partnerDashboard.status.cancelled")}</option>
                            </select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-6 text-gray-500">{t("partnerDashboard.noBookings")}</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PartnerDashboard;
