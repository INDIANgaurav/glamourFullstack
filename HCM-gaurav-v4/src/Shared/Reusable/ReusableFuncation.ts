export const statusColor = (status: string) => {
    switch (status) {
        case "pending":
            return "text-yellow-500";
        case "approved":
            return "text-green-500";
        case "rejected":
            return "text-red-500";
        case "cancelled":
            return "text-gray-500";
        default:
            return "text-gray-500";
    }
};