class MaintenanceSchedule < ApplicationRecord
  belongs_to :unit

  validates :unit, presence: true
  validates :start_date, :end_date, presence: true
  validates :status, inclusion: { in: %w[scheduled in_progress completed cancelled], allow_blank: true }
end
