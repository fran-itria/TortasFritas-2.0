import {
    IoHomeOutline,
    IoNewspaperOutline,
    IoChatbubbleEllipsesOutline,
    IoTicketOutline,
    IoPersonOutline
} from "react-icons/io5"

export const HomeIcon = ({ color }: { color: string }) => {
    return <IoHomeOutline color={color} size={20} />
}

export const OrdersIcon = ({ color }: { color: string }) => {
    return <IoNewspaperOutline color={color} size={20} />
}

export const ChatIcon = ({ color }: { color: string }) => {
    return <IoChatbubbleEllipsesOutline color={color} size={20} />
}

export const PointsIcon = ({ color }: { color: string }) => {
    return <IoTicketOutline color={color} size={20} />
}

export const ProfileIcon = ({ color }: { color: string }) => {
    return <IoPersonOutline color={color} size={20} />
}