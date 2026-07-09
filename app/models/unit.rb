class Unit < ApplicationRecord
  belongs_to :building
  belongs_to :floor
  belongs_to :unit_type
  belongs_to :parent, class_name: 'Unit', optional: true
  has_many :children, class_name: 'Unit', foreign_key: 'parent_id', dependent: :nullify
  has_many :amenities, dependent: :destroy
  has_many :bookings, dependent: :destroy
  has_many :maintenance_schedules, dependent: :destroy

  validates :building, :floor, :unit_type, presence: true
  validates :name, presence: true
  validates :capacity, numericality: { only_integer: true, greater_than: 0 }, allow_blank: true
  validates :status, inclusion: { in: %w[active inactive], allow_blank: true }
end
