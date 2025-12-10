import { Request, Response } from 'express';
import { GuestRepository } from '../repositories/GuestRepository';

export class CheckInListController {
  private guestRepository: GuestRepository;

  constructor() {
    this.guestRepository = new GuestRepository();

    this.getCheckInList = this.getCheckInList.bind(this);
  }

  async getCheckInList(req: Request, res: Response) {
    try {
      const { eventId } = req.params;

      const guests = await this.guestRepository.findAll(eventId);

      const checkInList = guests.map((guest: any) => ({
        id: guest.id,
        name: guest.name,
        email: guest.email,
        phone: guest.phone,
        uniqueCode: guest.code,
        status: guest.status,
        hasCheckedIn: !!guest.checkedInAt,
        checkedInAt: guest.checkedInAt,
        confirmedAt: guest.confirmedAt,
        children: guest.childCompanions?.map((child: any) => ({
          id: child.id,
          name: child.name,
          age: child.age,
          hasCheckedIn: !!child.checkedInAt,
          checkedInAt: child.checkedInAt,
          confirmedAt: child.confirmedAt,
        })) || [],
      }));

      const confirmedGuests = checkInList.filter((g: any) => g.status === 'CONFIRMED');
      
      const checkedInAdults = confirmedGuests.filter((g: any) => g.hasCheckedIn).length;
      const pendingAdults = confirmedGuests.filter((g: any) => !g.hasCheckedIn).length;
      
      const allChildren = confirmedGuests.flatMap((g: any) => g.children);
      const checkedInChildren = allChildren.filter((c: any) => c.hasCheckedIn).length;
      const pendingChildren = allChildren.filter((c: any) => !c.hasCheckedIn).length;

      return res.json({
        success: true,
        data: {
          guests: confirmedGuests,
          stats: {
            adults: {
              total: confirmedGuests.length,
              checkedIn: checkedInAdults,
              pending: pendingAdults,
            },
            children: {
              total: allChildren.length,
              checkedIn: checkedInChildren,
              pending: pendingChildren,
            },
            overall: {
              total: confirmedGuests.length + allChildren.length,
              checkedIn: checkedInAdults + checkedInChildren,
              pending: pendingAdults + pendingChildren,
            },
          },
        },
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message || 'Erro ao buscar lista de check-in',
      });
    }
  }
}
