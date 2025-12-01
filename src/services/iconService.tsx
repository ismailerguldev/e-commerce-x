import { CircleQuestionMark, Computer, Cpu, Shapes } from "lucide-react";
const Icons = ({ iconId }: { iconId?: string }) => {
    const id = iconId?.toLowerCase()
    switch (id) {
        case "toys":
            return <Shapes />
        case "electronics":
            return <Cpu />
        case "computers":
            return <Computer />
        default:
            return <CircleQuestionMark />
    }
}
export default Icons