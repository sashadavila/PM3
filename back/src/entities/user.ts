import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm"
import Credential from "./credentials"
import Appoinment from "./appoinments"

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    @Column()
    email: string

    @Column()
    birthdate: string

    
    @Column()
    nDni: string


    
    @OneToOne(() => Credential)
    @JoinColumn()
    credential: Credential

    
    @OneToMany(() => Appoinment, (appoinment) => appoinment.user, {eager: true})
    appoinments : Appoinment[]

}


export default User;