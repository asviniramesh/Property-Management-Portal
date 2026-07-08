class Unit < ApplicationRecord
  belongs_to :building
  belongs_to :floor
  belongs_to :parent, class_name: 'Unit', optional: true
  has_many :children, class_name: 'Unit', foreign_key: 'parent_id', dependent: :nullify
  has_many :amenities, dependent: :destroy
  has_many :bookings, dependent: :destroy
  has_many :maintenance_schedules, dependent: :destroy

  validates :name, presence: true
end
