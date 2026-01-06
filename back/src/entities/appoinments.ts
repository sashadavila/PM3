import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm"
import User from "./user"

@Entity({
    name:"appoinments"
})
export class Appoinment {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    date: string

    @Column()
    time: string

    @Column({
        default: "Active"
})
    status: string


    @Column()
    description: string


    
    @ManyToOne(() => User, (user) => user.appoinments)
    @JoinColumn({ name: "userId" })
    user: User
}




export default Appoinment;