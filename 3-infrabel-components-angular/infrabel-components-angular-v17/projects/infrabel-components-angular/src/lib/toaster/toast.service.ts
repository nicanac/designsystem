import { Injectable, OnDestroy } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Message } from 'primeng/api/message';
import {
    BehaviorSubject,
    ReplaySubject,
    Subscription,
    filter,
    interval,
    takeWhile,
    tap,
    withLatestFrom
} from 'rxjs';

export const durationMS = 10000;

@Injectable({
    providedIn: 'root',
})
export class ToastService implements OnDestroy {

    public toastsPaused = false;


    public _containerElements$$ = new ReplaySubject<Map<number, number>>(1);

    public elements$ = this._containerElements$$.asObservable();

    private _toastContainer = new Map<number, number>();


    private _subscriptions = new Subscription();
    private readonly _timeUpdateStepMs = 200;

    constructor(private readonly _messageService: MessageService) { }

    ngOnDestroy(): void {
        this._subscriptions.unsubscribe();
    }

    public clearToast(msg: Message): void {
        this._toastContainer.delete(msg.id);
        this._containerElements$$.next(this._toastContainer);
    }


    public resumeToasts(msg: Message[]): void {

        // for (let i = 0; i < msg.length; i++) {
        msg.forEach((message) => {
            message.life =
                durationMS -
                (this._toastContainer.get(message.id) ?? durationMS - 1);
            message.sticky = false;
        });
        this.toastsPaused = false;
    }

    public pauseToasts(messages: Message[]) {
        console.log('delaying', messages.length, ' messages');
        messages.forEach((message) => {
            message.sticky = true;
        });
        this.toastsPaused = true;
    }
    public showToast(): void {
        const id = Math.random();
        this.registerToast(id);
        this._messageService.add({
            severity: 'success',
            summary: 'My toast',
            detail: 'The detailed message',
            id,
            life: durationMS,
        });
    }

    public registerToast(id: number) {
        this._toastContainer.set(id, 0);
        if (this._toastContainer.size === 1) {
            this._startIncrement();
        }
        this._containerElements$$.next(this._toastContainer);
    }

    private _startIncrement() {
        console.log('starting increment');
        this._subscriptions.add(
            interval(this._timeUpdateStepMs)
                .pipe(
                    withLatestFrom(this.elements$),
                    filter(() => !this.toastsPaused),
                    tap(() => {
                        console.log('incrementing');
                        const newMap = new Map();
                        this._toastContainer.forEach((elapsedTime, messageId) => {
                            if (elapsedTime <= durationMS) {
                                newMap.set(messageId, elapsedTime + this._timeUpdateStepMs,
                                );
                            }
                        });
                        this._toastContainer = newMap;
                        this._containerElements$$.next(newMap);
                    }),
                    takeWhile(([,elements]) => elements.size > 0)
                )
                .subscribe()
        );
    }

}
