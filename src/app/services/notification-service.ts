import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

        private notifications: string[] = [
        "notification 1",
        "notification 2",
        "notification 3",
     //   "",
        "notification 4"
        ];
    
    getNotifications():Observable<string>{
        return new Observable((observer)=>{
            let counter=0;
           let interval= setInterval(() => {
                if(counter==this.notifications.length)
                    observer.complete();
                if(this.notifications[counter]=='')
                    observer.error("empty");
                observer.next(this.notifications[counter++]);
                
                
            }, 4000);

            return {
                unsubscribe:()=>{
                    clearInterval(interval);

                }
            }
        })
    }
}
